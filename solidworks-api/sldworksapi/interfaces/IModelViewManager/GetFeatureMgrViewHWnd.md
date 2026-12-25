---
type: method
interface: IModelViewManager
member: GetFeatureMgrViewHWnd
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [features, ui]
---

# IModelViewManager.GetFeatureMgrViewHWnd

Obsolete. Superseded by IModelViewManager::GetFeatureMgrViewHWndx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Gets the window handle for the specified FeatureManager design tree view.

## Signature

```csharp
System.Int32 GetFeatureMgrViewHWnd(System.Int32 FeatMgrViewPane)
```

## Parameters

- `FeatMgrViewPane` (System.Int32): FeatureManager design tree view as defined by swFeatMgrPane_e

## Return Value

Window handle for the specified FeatMgrViewPane

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeatMgrView`
