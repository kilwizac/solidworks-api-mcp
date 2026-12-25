---
type: property
interface: IPMIGtolData
member: InstanceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolData.InstanceCount

Gets the number of times this PMI Gtol is repeated.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 InstanceCount {get; set;}
```

## Return Value

Number of repeated instances of this Gtol

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
