---
type: property
interface: IMassProperty2
member: SelectedItems
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents, selections]
readonly: false
---

# IMassProperty2.SelectedItems

Gets or sets the list of bodies/components for which to calculate mass properties.

## Signature

```csharp
System.Object SelectedItems {get; set;}
```

## Return Value

Array of bodies for the part or components for the assembly

## Remarks

Pre-selected bodies/components are included in the returned array.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassProperty2.IncludeHiddenBodiesOrComponents`
