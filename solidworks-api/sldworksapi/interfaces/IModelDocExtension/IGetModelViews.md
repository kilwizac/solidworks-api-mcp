---
type: method
interface: IModelDocExtension
member: IGetModelViews
returns: ModelView
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.IGetModelViews

Gets the model views in this document.

## Signature

```csharp
ModelView IGetModelViews(System.Int32 NumModelViews)
```

## Parameters

- `NumModelViews` (System.Int32): Number of model views in this document

## Return Value

- in-process, unmanaged C++: Pointer to an array of model views

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IModelDocExtension::GetModelViewCount to get NumModelViews.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IModelDocExtension.GetModelViews`
- `IModelDoc2.GetFirstModelView`
- `IModelDoc2.IGetFirstModelView`
- `IModelView.GetNext`
- `IModelView.IGetNext`
