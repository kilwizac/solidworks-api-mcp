---
type: property
interface: IWizardHoleFeatureData2
member: Vertex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# IWizardHoleFeatureData2.Vertex

Gets the end-condition vertex for the Hole Wizard feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Object Vertex {get; set;}
```

## Return Value

Vertex

## Remarks

To set the end condition to a vertex, use IWizardHoleFeatureData2::SetEndConditionReference.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IWizardHoleFeatureData2.IVertex`
- `IWizardHoleFeatureData2.EndCondition`
- `IWizardHoleFeatureData2.GetEndConditionReference`
