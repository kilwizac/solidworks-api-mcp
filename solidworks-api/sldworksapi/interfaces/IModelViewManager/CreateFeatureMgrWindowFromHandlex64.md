---
type: method
interface: IModelViewManager
member: CreateFeatureMgrWindowFromHandlex64
returns: FeatMgrView
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [features, ui]
---

# IModelViewManager.CreateFeatureMgrWindowFromHandlex64

On 64-bit machines, creates a new view in the FeatureManager design tree using the specified .NET tab control.

## Signature

```csharp
FeatMgrView CreateFeatureMgrWindowFromHandlex64(System.String BitMapFile, System.Int64 WindowHandle, System.String ToolTip, System.Int32 WhichPane)
```

## Parameters

- `BitMapFile` (System.String): Fully qualified path to the bitmap file that you want to use for the control
- `WindowHandle` (System.Int64): Handle of the .NET tab control
- `ToolTip` (System.String): Text for the ToolTip
- `WhichPane` (System.Int32): Pane to use as defined in swFeatMgrPane_e

## Return Value

IFeatMgrView

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add .NET Controls to SOLIDWORKS using an Add-in (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_.NET_Controls_to_SOLIDWORKS_Using_an_Add-in_Example_CSharp.htm)
- [Add .NET Controls to SOLIDWORKS using an Add-in (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_.NET_Controls_to_SolidWorks_Using_an_Add-in_Example_VBNET.htm)

## See Also

- `IModelViewManager.DisplayWindowFromHandlex64`
- `IModelViewManager.CreateFeatureMgrWindowFromHandle`
