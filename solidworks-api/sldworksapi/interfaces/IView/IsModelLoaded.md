---
type: method
interface: IView
member: IsModelLoaded
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings, ui]
---

# IView.IsModelLoaded

Gets whether the model is loaded in this drawing view.

## Signature

```csharp
System.Boolean IsModelLoaded()
```

## Return Value

True if the model has been loaded, false if not

## Remarks

If the drawing document was loaded as Detached, then the return value will be false. To load the model, use IView::LoadModel.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IView.IsModelOutOfDate`
