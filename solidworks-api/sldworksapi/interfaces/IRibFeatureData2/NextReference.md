---
type: method
interface: IRibFeatureData2
member: NextReference
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IRibFeatureData2.NextReference

Cycles through the possible sketch entities that can be used to define the draft, if it is used, for ribs with multiple contours.

## Signature

```csharp
System.Int32 NextReference()
```

## Return Value

Index of the entity that is used

## Remarks

This method cycles through the entities. It starts at the beginning again once the last entity is reached.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
