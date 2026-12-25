---
type: property
interface: IDrSection
member: ExcludeFasteners
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings]
readonly: false
---

# IDrSection.ExcludeFasteners

Gets or sets whether to exclude fasteners in the section view.

## Signature

```csharp
System.Boolean ExcludeFasteners {get; set;}
```

## Return Value

True to exclude fasteners, false to include them

## Remarks

Call IModelDoc2::EditRebuild3 after calling this property.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
