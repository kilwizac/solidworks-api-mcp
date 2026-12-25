---
type: method
interface: IModelView
member: IGetNext
returns: ModelView
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [ui]
---

# IModelView.IGetNext

Gets the next model view after this model view.

## Signature

```csharp
ModelView IGetNext()
```

## Return Value

Next model view or NULLif no more model views exist

## Remarks

You can traverse through the model views in a document by using this method to get the initial view and each of the following views. When this method returns Nothing, you have reached the end of the list.

See IModelDoc2::EnumModelViews for a method for traversing the model views on a document.

## Availability

SOLIDWORKS 98Plus, datecode 1998319

## See Also

- `IModelView.GetNext`
- `IModelDoc2.GetFirstModelView`
- `IModelDoc2.IGetFirstModelView`
- `IModelDoc2.ActiveView`
- `IModelDoc2.IActiveView`
- `IEnumModelViews.Next`
