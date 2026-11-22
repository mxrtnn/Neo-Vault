using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Security.Cryptography;
using System.Threading.Tasks;
using System.Windows.Forms;

internal static class NeoVaultDownload
{
    private const string ReleaseVersion = "__VERSION__";
    private const string PayloadHash = "__PAYLOAD_HASH__";
    private static volatile bool cancelled;
    private static Process extractor;

    [STAThread]
    private static int Main(string[] args)
    {
        if (args.Length == 2 && args[0] == "--verify")
        {
            try { Extract(Path.GetFullPath(args[1]), delegate(string message) { }); return 0; }
            catch (Exception error) { Console.Error.WriteLine(error); return 1; }
        }
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        string target = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", "Neo-Vault", "versions", ReleaseVersion + "-" + PayloadHash.Substring(0, 10));
        using (Form form = new Form())
        {
            form.Text = "Neo-Vault";
            form.ClientSize = new Size(480, 430);
            form.StartPosition = FormStartPosition.CenterScreen;
            form.FormBorderStyle = FormBorderStyle.FixedDialog;
            form.MaximizeBox = false;
            form.BackColor = Color.FromArgb(9, 10, 16);
            form.ForeColor = Color.White;
            form.Font = new Font("Segoe UI", 10);
            using (Stream icon = Resource("BrandIcon")) form.Icon = new Icon(icon);
            PictureBox art = new PictureBox { Location = new Point(156, 25), Size = new Size(168, 168), SizeMode = PictureBoxSizeMode.Zoom };
            using (Stream image = Resource("Brand")) using (Image original = Image.FromStream(image)) art.Image = new Bitmap(original);
            Label title = new Label { Text = "NEO-VAULT", Location = new Point(30, 205), Size = new Size(420, 35), TextAlign = ContentAlignment.MiddleCenter, Font = new Font("Segoe UI", 18, FontStyle.Bold) };
            Label status = new Label { Text = "Preparando tu sala arcade…", Location = new Point(30, 255), Size = new Size(420, 52), TextAlign = ContentAlignment.MiddleCenter };
            Label note = new Label { Text = "MAME incluido · ROMs por separado\nLa preparación solo es necesaria la primera vez.", Location = new Point(30, 310), Size = new Size(420, 48), TextAlign = ContentAlignment.MiddleCenter, ForeColor = Color.FromArgb(185, 170, 190) };
            ProgressBar progress = new ProgressBar { Location = new Point(65, 375), Size = new Size(350, 8), Style = ProgressBarStyle.Marquee };
            form.Controls.AddRange(new Control[] { art, title, status, note, progress });
            bool finished = false;
            form.FormClosing += delegate { if (!finished) { cancelled = true; try { if (extractor != null && !extractor.HasExited) extractor.Kill(); } catch { } } };
            form.Shown += delegate
            {
                Task.Factory.StartNew(delegate
                {
                    try
                    {
                        Extract(target, delegate(string message)
                        {
                            if (!form.IsDisposed) try { form.BeginInvoke((Action)delegate { status.Text = message; }); } catch (InvalidOperationException) { }
                        });
                        if (cancelled) return;
                        Process.Start(new ProcessStartInfo(Path.Combine(target, "neo-vault.exe")) { WorkingDirectory = target, UseShellExecute = true });
                        finished = true;
                        if (!form.IsDisposed) form.BeginInvoke((Action)delegate { form.Close(); });
                    }
                    catch (Exception error)
                    {
                        if (cancelled || form.IsDisposed) return;
                        form.BeginInvoke((Action)delegate
                        {
                            finished = true;
                            progress.Style = ProgressBarStyle.Blocks;
                            status.Text = "No se pudo preparar Neo-Vault.";
                            MessageBox.Show(form, error.Message, "Neo-Vault", MessageBoxButtons.OK, MessageBoxIcon.Error);
                        });
                    }
                });
            };
            Application.Run(form);
            art.Image.Dispose();
        }
        return 0;
    }

    private static Stream Resource(string name)
    {
        Stream stream = Assembly.GetExecutingAssembly().GetManifestResourceStream(name);
        if (stream == null) throw new InvalidDataException("Falta un recurso de Neo-Vault: " + name);
        return stream;
    }

    private static void Extract(string directory, Action<string> status)
    {
        directory = Path.GetFullPath(directory);
        if (directory.IndexOf('"') >= 0) throw new IOException("Ruta de destino no válida.");
        string receipt = Path.Combine(directory, ".neo-vault-release");
        string executable = Path.Combine(directory, "neo-vault.exe");
        if (File.Exists(receipt) && File.ReadAllText(receipt) == PayloadHash && File.Exists(executable)) return;
        Directory.CreateDirectory(directory);
        // A fixed private release folder is reused after an interrupted extraction.
        // The embedded archive only contains program files and never user data.
        string temporary = Path.Combine(directory, ".preparing-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(temporary);
        string[] files = { "payload.7z", "7z.exe", "7z.dll" };
        string[] resources = { "Payload", "SevenZip", "SevenZipDll" };
        try
        {
            status("Comprobando los archivos de la descarga…");
            for (int i = 0; i < files.Length; i++)
            {
                if (cancelled) throw new OperationCanceledException();
                using (Stream source = Resource(resources[i])) using (FileStream output = File.Create(Path.Combine(temporary, files[i]))) source.CopyTo(output);
            }
            string archive = Path.Combine(temporary, files[0]);
            using (SHA256 sha = SHA256.Create()) using (FileStream source = File.OpenRead(archive))
            {
                string actual = BitConverter.ToString(sha.ComputeHash(source)).Replace("-", "").ToLowerInvariant();
                if (actual != PayloadHash) throw new InvalidDataException("La descarga no está completa o fue modificada.");
            }
            if (cancelled) throw new OperationCanceledException();
            status("Preparando MAME y Neo-Vault. Puede tardar un momento…");
            ProcessStartInfo info = new ProcessStartInfo(Path.Combine(temporary, "7z.exe"), "x \"" + archive + "\" \"-o" + directory + "\" -y -aoa -bsp0");
            info.UseShellExecute = false;
            info.CreateNoWindow = true;
            info.RedirectStandardOutput = true;
            info.RedirectStandardError = true;
            using (Process child = new Process())
            {
                child.StartInfo = info;
                child.OutputDataReceived += delegate { };
                child.ErrorDataReceived += delegate { };
                extractor = child;
                child.Start(); child.BeginOutputReadLine(); child.BeginErrorReadLine();
                child.WaitForExit();
                if (cancelled) throw new OperationCanceledException();
                if (child.ExitCode != 0) throw new IOException("No se pudo extraer la aplicación. Comprueba el espacio libre y vuelve a intentarlo.");
                extractor = null;
            }
            if (!File.Exists(executable) || !File.Exists(Path.Combine(directory, "runtime", "mame-0277", "mame.exe"))) throw new InvalidDataException("Faltan archivos de la aplicación.");
            File.WriteAllText(receipt, PayloadHash);
            status("Abriendo Neo-Vault…");
        }
        finally
        {
            // Delete only the three files created by this run; no recursive cleanup.
            foreach (string file in files) try { File.Delete(Path.Combine(temporary, file)); } catch { }
            try { Directory.Delete(temporary, false); } catch { }
        }
    }
}
