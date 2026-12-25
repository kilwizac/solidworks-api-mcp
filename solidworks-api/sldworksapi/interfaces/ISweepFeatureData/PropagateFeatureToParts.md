---
type: property
interface: ISweepFeatureData
member: PropagateFeatureToParts
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [features, parts]
readonly: false
---

# ISweepFeatureData.PropagateFeatureToParts

Gets and sets whether to extend the swept-cut feature to all affected parts in the assembly.

## Signature

```csharp
System.Boolean PropagateFeatureToParts {get; set;}
```

## Return Value

True to extend the swept-cut feature to all affected parts in the assembly, false to not

## Remarks

Use this property, ISweepFeatureData::AssemblyFeatureScope, and ISweepFeatureData::AutoSelectComponents to insert sweep cuts into an assembly.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2011 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)
