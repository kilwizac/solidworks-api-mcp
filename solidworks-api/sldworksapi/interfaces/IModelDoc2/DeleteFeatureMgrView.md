---
type: method
interface: IModelDoc2
member: DeleteFeatureMgrView
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.DeleteFeatureMgrView

Obsolete. Superseded by IModelDocExtension::DeleteFeatureMgrViewx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Removes the specified tab in the FeatureManager design tree.

## Signature

```csharp
void DeleteFeatureMgrView(ref System.Int32 AppView)
```

## Parameters

- `AppView` (System.Int32): View handle of the FeatureManager design tree view to delete

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

On the appropriate notification, you can call this method to clean up and delete your FeatureManager design tree view.

Use this method with IModelViewManager::CreateFeatureMgrView2 or IModelDoc2::AddFeatureMgrView3.

| If you created the FeatureManager design tree view using... | Then... |
|---|---|
| IModelViewManager::CreateFeatureMgrView2 | Calling IModelDoc2::DeleteFeatureMgrView destroys the CView object used for the FeatureManager design tree view. |
| IModelDoc2::AddFeatureMgrView3 | Your application allocated the CView object and calling IModelDoc2::DeleteFeatureMgrView does not destroy the CView object. In this case, you must destroy the CVew object using the appropriate destructor. Never use the delete operator directly on the CView object. Always use one of the appropriate MFC view destructors. |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
