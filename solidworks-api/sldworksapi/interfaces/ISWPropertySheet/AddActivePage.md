---
type: method
interface: ISWPropertySheet
member: AddActivePage
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [ui]
---

# ISWPropertySheet.AddActivePage

Adds a third-party CPropertyPage to ISWPropertySheet and adds an ActiveX control on top of the page.

## Signature

```csharp
System.Int32 AddActivePage(System.String Title, System.String ProgId, System.String LicenseKey)
```

## Parameters

- `Title` (System.String): Title of CPropertyPage
- `ProgId` (System.String): Name, ProgID, or CLSID of the ActiveX control (see Remarks)
- `LicenseKey` (System.String): License key for the ActiveX control

## Return Value

Index of CPropertyPage on ISWPropertySheet

## Remarks

Typically, this method is called from the ISldWorks PropertySheetCreateNotify event handler. See the Example section.

The ProgID argument accepts any of these values:
- OLE short name or ProgID for the class; for example, "MSCAL.Calendar". The name must match the name registered by the control.

- String form of a CLSID, contained within braces, for example, "{9DBAFCCF-592F-101B-85CE-00608CEC297B}".

See also Keystrokes and Accelerator Keys in ActiveX Modeless Dialogs and PropertyManager Pages.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Example on the help page of ISWPropertySheet.AddActivePage](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISWPropertySheet~AddActivePage.html)
