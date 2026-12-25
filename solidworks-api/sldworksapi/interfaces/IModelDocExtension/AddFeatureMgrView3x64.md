---
type: method
interface: IModelDocExtension
member: AddFeatureMgrView3x64
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2026 SP1
categories: [core, features, ui]
---

# IModelDocExtension.AddFeatureMgrView3x64

Adds the specified tab to the FeatureManager design tree view in x64 applications.

## Signature

```csharp
System.Boolean AddFeatureMgrView3x64(ref System.Int64 Bitmap, ref System.Int64 AppView, System.String ToolTip, System.Int32 WhichPane)
```

## Parameters

- `Bitmap` (System.Int64): Pointer to the bitmap that you want to use for the FeatureManager design tree tab; the bitmap should be no larger than 16x18; this standard pointer is created by performing a New on Cbitmap
- `AppView` (System.Int64): Pointer to an existing view that you want to use as your FeatureManager design tree view. If you do not have an existing view, then use IModelViewMgr::CreateFeatureMgrView2, which returns a view handle
- `ToolTip` (System.String): Tooltip string
- `WhichPane` (System.Int32): Pane in which to add the view as defined in swFeatMgrPane_e

## Return Value

True if the FeatureManager design tree view tab is added successfully, false if not

## Remarks

See the Remarks in IModelDoc2::AddFeatureMgrView3 for more information about using this x64 method.

## Availability

SOLIDWORKS 2026 SP01, Revision Number 34.1

## See Also

- `IModelDocExtension.ActivateFeatureMgrViewx64`
- `IModelDocExtension.DeActivateFeatureMgrViewx64`
