---
type: method
interface: IModelDoc2
member: AddFeatureMgrView3
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.AddFeatureMgrView3

Obsolete. Superseded by IModelDocExtension::AddFeatureMgrView3x64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Adds the specified tab to the FeatureManager design tree view.

## Signature

```csharp
System.Boolean AddFeatureMgrView3(ref System.Int32 Bitmap, ref System.Int32 AppView, System.String ToolTip, System.Int32 WhichPane)
```

## Parameters

- `Bitmap` (System.Int32): Pointer to the bitmap that you want to use for the FeatureManager design tree tab; the bitmap should be no larger than 16x18; this standard pointer is created by performing a New on Cbitmap
- `AppView` (System.Int32): Pointer to an existing view that you want to use as your FeatureManager design tree view. If you do not have an existing view, then use IModelViewMgr::CreateFeatureMgrView2, which returns a view handle
- `ToolTip` (System.String): ToolTip string
- `WhichPane` (System.Int32): Pane in which to add the view as defined in swFeatMgrPane_e

## Return Value

True if the FeatureManager design tree view tab is added successfully, false if not

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDocExtension.AddFeatureMgrView3x64`
