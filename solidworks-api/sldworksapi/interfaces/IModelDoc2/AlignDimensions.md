---
type: method
interface: IModelDoc2
member: AlignDimensions
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, dimensions, documents, ui]
---

# IModelDoc2.AlignDimensions

Obsolete. Superseded by IModelDocExtension::AlignDimensions.

## Signature

```csharp
void AlignDimensions()
```

## Remarks

This method attempts to sort the selected dimensions into three groups: linear, ordinate, and angular. Within the linear group, it sorts by measured direction. Each of these dimensions are then aligned with the other like dimensions. These are then updated and dragged together.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.AlignOrdinate`
- `IModelDoc2.AlignParallelDimensions`
- `IModelDoc2.BreakDimensionAlignment`
