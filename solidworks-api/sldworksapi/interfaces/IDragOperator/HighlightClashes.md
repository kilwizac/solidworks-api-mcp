---
type: property
interface: IDragOperator
member: HighlightClashes
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
readonly: false
---

# IDragOperator.HighlightClashes

Gets or sets whether to highlight clashes.

## Signature

```csharp
System.Boolean HighlightClashes {get; set;}
```

## Return Value

True if clash highlighting is enabled, false if it is disabled

## Remarks

This property enables visual feedback when collisions occur between components selected for collision detection.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDragOperator.HearClashes`
