---
type: property
interface: IDragOperator
member: HearClashes
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
readonly: false
---

# IDragOperator.HearClashes

Gets or sets whether sound is associated with entity clashes.

## Signature

```csharp
System.Boolean HearClashes {get; set;}
```

## Return Value

True if the sound for clashes is enabled, false if it is disabled

## Remarks

This property enables audio feedback when collisions occur between components selected for collision detection.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDragOperator.HighlightClashes`
