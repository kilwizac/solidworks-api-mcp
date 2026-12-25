---
type: method
interface: IDetailCircle
member: SetLabel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP1
categories: [drawings]
---

# IDetailCircle.SetLabel

Sets the label for this detail circle.

## Signature

```csharp
System.Boolean SetLabel(System.String Label)
```

## Parameters

- `Label` (System.String): Label for this detail view

## Return Value

True if label is set, false if not

## Remarks

Setting the detail circle label also updates the detail view label.

## Availability

SOLIDWORKS 2004 SP1, Revision Number 12.1

## See Also

- `IDetailCircle.GetLabel`
- `IDrawingDoc.CreateDetailViewAt3`
- `IDrawingDoc.ICreateDetailViewAt3`
- `IDetailCircle.SetLabelPosition`
