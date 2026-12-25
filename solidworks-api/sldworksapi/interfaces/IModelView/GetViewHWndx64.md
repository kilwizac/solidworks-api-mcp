---
type: method
interface: IModelView
member: GetViewHWndx64
returns: System.Int64
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [ui]
---

# IModelView.GetViewHWndx64

Gets the Microsoft window handle for this model view in 64-bit applications.

## Signature

```csharp
System.Int64 GetViewHWndx64()
```

## Return Value

Microsoft window handle

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

Window handles are not unique across computers.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2

## Examples

- [Get Names of Components, Window Handles, and DIBSECTIONs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_CSharp.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VBNET.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VB.htm)

## See Also

- `IModelWindow.HWnd`
