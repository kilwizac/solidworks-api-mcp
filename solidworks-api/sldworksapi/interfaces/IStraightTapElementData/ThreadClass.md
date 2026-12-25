---
type: property
interface: IStraightTapElementData
member: ThreadClass
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IStraightTapElementData.ThreadClass

Gets or sets the thread class for this straight tap hole element.

## Signature

```csharp
System.Int32 ThreadClass {get; set;}
```

## Return Value

Thread class as defined in swStraightTapHoleThreadClass_e

## Remarks

This property is valid only if IStraightTapElementData::ThreadClassOverride is set to true.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

See the IStraightTapElementData examples.
