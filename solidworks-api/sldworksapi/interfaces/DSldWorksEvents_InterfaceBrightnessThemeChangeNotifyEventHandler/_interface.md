---
type: event
interface: DSldWorksEvents_InterfaceBrightnessThemeChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2016 SP1
categories: [documents]
---

# DSldWorksEvents_InterfaceBrightnessThemeChangeNotifyEventHandler

Notifies an add-in when the SOLIDWORKS background changes.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_InterfaceBrightnessThemeChangeNotifyEventHandler(System.Int32 ThemeType, ref System.Object Colors)
```

## Parameters

- `ThemeType` (System.Int32): SOLIDWORKS background as defined in swInterfaceBrightnessTheme_e
- `Colors` (System.Object): Array of RGB (Red, Green, Blue) decimal values (see Remarks)

## Remarks

The Colors array is indexed by swInterfaceBrightnessColor_e.

To get the SOLIDWORKS background:
- theme, use ISwHtmlInterface::GetInterfaceBrightnessTheme.
- theme and colors, ISldWorks::GetInterfaceBrightnessThemeColors.

If developing a C++ application, use swAppInterfaceBrightnessThemeChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2016 SP1, Revision Number 24.1

## Examples

- [Add Shortcut Menus to Add-ins (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Shortcut_Menus_to_Add-ins_VBNET.htm)
- [Add Shortcut Menus to Add-ins (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Shortcut_Menus_to_Add-ins_CSharp.htm)
