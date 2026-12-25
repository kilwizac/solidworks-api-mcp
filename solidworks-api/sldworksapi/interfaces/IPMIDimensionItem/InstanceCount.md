---
type: property
interface: IPMIDimensionItem
member: InstanceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDimensionItem.InstanceCount

Gets the instance count of this PMI dimension item.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 InstanceCount {get; set;}
```

## Return Value

Number of instances of this dimension item

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
