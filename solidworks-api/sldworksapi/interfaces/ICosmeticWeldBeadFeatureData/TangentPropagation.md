---
type: property
interface: ICosmeticWeldBeadFeatureData
member: TangentPropagation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.TangentPropagation

Gets or sets whether to apply the weld bead to all edges that are tangent to the selected faces or edges.

## Signature

```csharp
System.Boolean TangentPropagation {get; set;}
```

## Return Value

True to apply the weld bead to all edges that are tangent to the selected faces or edges, false to not (see Remarks)

## Remarks

| If this property is... | Then use... |
|---|---|
| True | ICosmeticWeldBeadFeatureData::FromToLength to enable the from/to length properties |
| False | ICosmeticWeldBeadFeatureData::Side to define how to apply the weld bead to the selected faces or edges |

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [ICosmeticWeldBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICosmeticWeldBeadFeatureData.html)
