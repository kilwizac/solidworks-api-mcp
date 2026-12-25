---
type: method
interface: IModelDoc2
member: IGetModelViewNames
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetModelViewNames

Gets a list containing the names of each model view in this document.

## Signature

```csharp
System.String IGetModelViewNames()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array containing the names of each model view in this document
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetModelViewCount`
- `IModelDoc2.GetModelViewNames`
- `IModelDoc2.GetFirstModelView`
- `IModelDoc2.IGetFirstModelView`
- `IModelDoc2.ActiveView`
- `IModelDoc2.IActiveView`
- `IModelDoc2.ModelViewManager`
- `IModelView`
- `IModelDoc2.EnumModelViews`
