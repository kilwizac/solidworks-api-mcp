---
type: method
interface: IModelViewManager
member: CreateFeatureMgrWindowFromHandle
returns: FeatMgrView
docset: sldworksapi
deprecated: true
since_version: 2011 SP0
categories: [features, ui]
---

# IModelViewManager.CreateFeatureMgrWindowFromHandle

Obsolete. Superseded by IModelViewManager::CreateFeatureMgrWindowFromHandlex64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Creates a new view in the FeatureManager design tree using the specified .NET tab control.

## Signature

```csharp
FeatMgrView CreateFeatureMgrWindowFromHandle(System.String BitMapFile, System.Int32 WindowHandle, System.String ToolTip, System.Int32 WhichPane)
```

## Parameters

- `BitMapFile` (System.String): Fully qualified path to the bitmap file that you want to use for the control
- `WindowHandle` (System.Int32): Handle of the .NET tab control
- `ToolTip` (System.String): Text for the ToolTip
- `WhichPane` (System.Int32): Pane to use as defined in swFeatMgrPane_e

## Return Value

IFeatMgrView

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IModelViewManager.DisplayWindowFromHandle`
