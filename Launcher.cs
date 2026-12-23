using System;
using System.IO;
using System.Reflection;
using System.Diagnostics;
using System.Windows.Forms;
class Academy {
 [STAThread] static void Main(){
 try {
 string folder=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"EverQuestAcademy");
 Directory.CreateDirectory(folder);
 string page=Path.Combine(folder,"index.html");
 var assembly=Assembly.GetExecutingAssembly();
 foreach(string file in assembly.GetManifestResourceNames())
 using(var input=assembly.GetManifestResourceStream(file)){
 using(var output=File.Create(Path.Combine(folder,file))) input.CopyTo(output);
 }
 string edge=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),"Microsoft","Edge","Application","msedge.exe");
 Process.Start(edge,"--app=\""+new Uri(page).AbsoluteUri+"\" --window-size=1200,850");
 } catch(Exception e){MessageBox.Show(e.Message,"EverQuest Academy");}
 }
}

