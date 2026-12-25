---
type: property
interface: ILoftFeatureData
member: Merge
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.Merge

Gets or sets whether to merge the results of this loft feature in a multibody part.

## Signature

```csharp
System.Boolean Merge {get; set;}
```

## Return Value

True merges the results of this loft feature in a multibody part, false does not

## Remarks

The merge results option tells the SOLIDWORKS Design software whether to merge the new body or bodies with existing bodies in the multibody part. This property is set to True by default.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
