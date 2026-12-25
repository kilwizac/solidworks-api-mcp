---
type: method
interface: IModelDoc2
member: DeleteNamedView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.DeleteNamedView

Deletes the specified model view.

## Signature

```csharp
System.Boolean DeleteNamedView(System.String ViewName)
```

## Parameters

- `ViewName` (System.String): Name of the model view to delete

## Return Value

True if the named view is deleted, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ShowNamedView2`
- `IModelDoc2.NameView`
- `IModelDocExtension.GetNamedViewRotation`
- `IModelDocExtension.IGetNamedViewRotation`
