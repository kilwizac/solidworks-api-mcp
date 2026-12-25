---
type: method
interface: IView
member: LoadModel
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings, ui]
---

# IView.LoadModel

Loads the model if the model has not already been loaded for this drawing view.

## Signature

```csharp
System.Int32 LoadModel()
```

## Return Value

0 if the model was loaded, -1 if not

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IView.IsModelLoaded`
- `IView.IsModelOutOfDate`
