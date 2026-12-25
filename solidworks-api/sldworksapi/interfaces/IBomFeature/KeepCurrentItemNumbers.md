---
type: property
interface: IBomFeature
member: KeepCurrentItemNumbers
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [drawings, features]
readonly: false
---

# IBomFeature.KeepCurrentItemNumbers

Gets or sets whether item numbers are kept with their components when reordering rows of a BOM table.

## Signature

```csharp
System.Boolean KeepCurrentItemNumbers {get; set;}
```

## Return Value

True if item numbers are kept with their components when reordering rows, false if not

## Remarks

Rows in a BOM table can be reordered in several different ways. For example, you can interactively reorder the rows manually in the Bill of Materials Properties dialog box and you can programmatically reorder rows using IBomFeature::FollowAssemblyOrder2.

## Availability

SOLIDWORKS 2004 SP2 and later

## Examples

- [IBomFeature](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IBomFeature.html)
