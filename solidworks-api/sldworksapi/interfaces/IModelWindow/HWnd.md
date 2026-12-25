---
type: property
interface: IModelWindow
member: HWnd
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [ui]
readonly: true
---

# IModelWindow.HWnd

Obsolete. Superseded by IModelWindow::HWndx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Gets the handle to this model window.

## Signature

```csharp
System.Int32 HWnd {get;}
```

## Return Value

Handle for this model window

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Switch Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Switch_Documents_Example_CSharp.htm)
- [Switch Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Switch_Documents_Example_VBNET.htm)
- [Switch Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Switch_Documents_Example_VB.htm)
