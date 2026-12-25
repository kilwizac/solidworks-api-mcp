---
type: method
interface: IModelViewManager
member: GetFeatureMgrViewHWndx64
returns: System.Int64
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [features, ui]
---

# IModelViewManager.GetFeatureMgrViewHWndx64

Gets the window handle for the specified FeatureManager design tree view in 64-bit applications.

## Signature

```csharp
System.Int64 GetFeatureMgrViewHWndx64(System.Int32 FeatMgrViewPane)
```

## Parameters

- `FeatMgrViewPane` (System.Int32): FeatureManager design tree view as defined by swFeatMgrPane_e

## Return Value

Window handle for the specified FeatMgrViewPane

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2

## See Also

- `IFeatMgrView`
- `IModelViewManager.GetFeatureMgrViewHWnd`
