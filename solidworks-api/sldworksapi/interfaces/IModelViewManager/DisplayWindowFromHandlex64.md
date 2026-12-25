---
type: method
interface: IModelViewManager
member: DisplayWindowFromHandlex64
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IModelViewManager.DisplayWindowFromHandlex64

Displays a .NET control in this model view on 64-bit machines.

## Signature

```csharp
System.Boolean DisplayWindowFromHandlex64(System.String Name, System.Int64 WindowHandle, System.Boolean SplitWindow)
```

## Parameters

- `Name` (System.String): User-defined label that appears on the tab
- `WindowHandle` (System.Int64): 64-bit handle of the .NET control
- `SplitWindow` (System.Boolean): True to add a splitter window, false to not

## Return Value

True if .NET control is created, false if not

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS software.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add .NET Controls to SOLIDWORKS using an Add-in (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_.NET_Controls_to_SOLIDWORKS_Using_an_Add-in_Example_CSharp.htm)
- [Add .NET Controls to SOLIDWORKS using an Add-in (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_.NET_Controls_to_SolidWorks_Using_an_Add-in_Example_VBNET.htm)

## See Also

- `IModelViewManager.CreateFeatureMgrWindowFromHandlex64`
