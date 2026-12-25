---
type: property
interface: IWizardHoleFeatureData2
member: IVertex
returns: Vertex
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# IWizardHoleFeatureData2.IVertex

Gets the end-condition vertex for the Hole Wizard feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
Vertex IVertex {get; set;}
```

## Return Value

Vertex

## Remarks

To if end condition is to a vertex, use IWizardHoleFeatureData2::SetEndConditionReference.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IWizardHoleFeatureData2.Vertex`
- `IWizardHoleFeatureData2.EndCondition`
- `IWizardHoleFeatureData2.GetEndConditionReference`
