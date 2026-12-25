---
type: property
interface: IDimension
member: DimensionLineDirection
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
readonly: false
---

# IDimension.DimensionLineDirection

Gets or sets the direction of this dimension line.

## Signature

```csharp
MathVector DimensionLineDirection {get; set;}
```

## Return Value

Pointer to the IMathVector object

## Remarks

This method only supports feature dimensions.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDimension.ExtensionLineDirection`
