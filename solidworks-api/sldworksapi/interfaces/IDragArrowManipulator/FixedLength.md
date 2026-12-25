---
type: property
interface: IDragArrowManipulator
member: FixedLength
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# IDragArrowManipulator.FixedLength

Gets or sets whether the origin can be changed.

## Signature

```csharp
System.Boolean FixedLength {get; set;}
```

## Return Value

True to permit changing the origin, false to not

## Remarks

Set this property to true before calling IDragArrowManipulator::Origin to change the origin.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

See IDragArrowManipulator examples.

## See Also

- `IDragArrowManipulator.Length`
- `IDragArrowManipulator.LengthOppositeDirection`
