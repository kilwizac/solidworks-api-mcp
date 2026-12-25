---
type: method
interface: IPMIDimensionItem
member: IsReferenceOnly
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIDimensionItem.IsReferenceOnly

Gets whether this PMI dimension is reference only.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Boolean IsReferenceOnly()
```

## Return Value

True if this PMI dimension is reference-only, false if not

## Remarks

If this method returns true, then this dimension item is used for information purposes only. It does not govern production or inspection operations.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
