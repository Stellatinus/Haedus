using System.Runtime.InteropServices;

namespace Haedus.App.WinUI;

/// <summary>
/// Angoli stondati della finestra su Windows 11 (DWMWA_WINDOW_CORNER_PREFERENCE). Su Windows 10
/// l'attributo non esiste e la chiamata non ha effetto.
/// </summary>
internal static class WindowCorners
{
    private const int DwmwaWindowCornerPreference = 33;
    private const int DwmwcpRound = 2;

    [DllImport("dwmapi.dll")]
    private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attribute, ref int value, int size);

    /// <summary>Chiede a DWM gli angoli arrotondati per la finestra dell'app.</summary>
    public static void Apply(Microsoft.Maui.Controls.Window window)
    {
        if (window.Handler?.PlatformView is not Microsoft.UI.Xaml.Window native)
            return;

        var hwnd = WinRT.Interop.WindowNative.GetWindowHandle(native);
        var preference = DwmwcpRound;
        DwmSetWindowAttribute(hwnd, DwmwaWindowCornerPreference, ref preference, sizeof(int));
    }
}
