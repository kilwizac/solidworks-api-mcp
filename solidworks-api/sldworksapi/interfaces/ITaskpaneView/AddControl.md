---
type: method
interface: ITaskpaneView
member: AddControl
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
---

# ITaskpaneView.AddControl

Adds an ActiveX control to the Task Pane view.

## Signature

```csharp
System.Object AddControl(System.String ClassName, System.String LicKey)
```

## Parameters

- `ClassName` (System.String): Name or class ID for the ActiveX control
- `LicKey` (System.String): License key for the ActiveX control

## Return Value

Pointer to the IUnknown interface for this ActiveX control

## Remarks

If the ActiveX control added is a dialog, then see Microsoft KB Archive/92905, "DlgTab.exe - Infinite Loop Moving through Dialog Ctrl". Follow the instructions in this article, or turn off Control Parent in Extended Styles of Dialog for the dialog.

See also Keystrokes and Accelerator Keys in ActiveX Modeless Dialogs and PropertyManager Pages.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Add Buttons to Task Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VB.htm)
- [Add Buttons to Task Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_VBNET.htm)
- [Add Buttons to Task Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Buttons_to_Task_Pane_Example_CSharp.htm)
