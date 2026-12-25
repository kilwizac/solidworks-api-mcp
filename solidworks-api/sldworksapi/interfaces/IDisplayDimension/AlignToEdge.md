---
type: method
interface: IDisplayDimension
member: AlignToEdge
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2024 SP3
categories: [dimensions, geometry]
---

# IDisplayDimension.AlignToEdge

Aligns this linear dimension with the specified edge.

## Signature

```csharp
System.Boolean AlignToEdge(System.Object AlignmentEdge)
```

## Parameters

- `AlignmentEdge` (System.Object): IEdge

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2024 SP03, Revision Number 32.3

## See Also

- `IDisplayDimension.SetHorizontal`
- `IDisplayDimension.SetVertical`
