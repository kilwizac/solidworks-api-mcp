---
type: method
interface: IModelDoc2
member: IGetFirstModelView
returns: ModelView
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetFirstModelView

Gets the first view in a model document.

## Signature

```csharp
ModelView IGetFirstModelView()
```

## Return Value

First model view in the document

## Remarks

You can traverse through the model views in a document by using this method to get the initial view and IModelView::IGetNext to get each of the following views. You have reached the end of the list when IModelView::GetNext returns NULL,.

See IModelDoc2::EnumModelViews for traversing the model views on a document.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetFirstModelView`
- `IModelDoc2.GetModelViewCount`
- `IModelDoc2.GetModelViewNames`
- `IModelDoc2.IGetModelViewNames`
- `IModelDoc2.ActiveView`
- `IModelDoc2.IActiveView`
- `IModelDoc2.ModelViewManager`
- `IModelDoc2.EnumModelViews`
- `IModelDocExtension.GetModelViewCount`
- `IModelDocExtension.GetModelViews`
- `IModelDocExtension.IGetModelViews`
