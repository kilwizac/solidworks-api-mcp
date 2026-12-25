---
type: method
interface: IFeatMgrView
member: GetFeatMgrViewWnd
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [ui]
---

# IFeatMgrView.GetFeatMgrViewWnd

Obsolete. Superseded by IFeatMgrView::GetFeatMgrViewWndx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Gets the FeatureManager design tree view window handle as a CWnd object.

## Signature

```csharp
System.Int32 GetFeatMgrViewWnd()
```

## Return Value

CWnd handle of the FeatureManager design tree view

## Remarks

If your application must be x64 compatible, then use IFeatMgrView::GetFeatMgrViewWndx64.

You can use this CWnd in combination with standard MFC calls to draw into this view.

Call this method when the FeatureManager design tree is created with IModelViewManager::CreateFeatureMgrView2. You do not need to call this method with IModelDoc2::AddFeatureMgrView3, because you created the view and already have its handle.

## See Also

- `IModelViewManager.GetFeatureMgrViewHWnd`
