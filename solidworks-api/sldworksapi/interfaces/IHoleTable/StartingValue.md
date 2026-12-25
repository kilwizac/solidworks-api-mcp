---
type: property
interface: IHoleTable
member: StartingValue
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2011 SP2
categories: [drawings]
readonly: false
---

# IHoleTable.StartingValue

Gets or sets the starting value for the datum tags of this hole table.

## Signature

```csharp
System.String StartingValue {get; set;}
```

## Return Value

A letter from A to Z, if the template of this hole table uses letter tags; a positive integer, if it uses number tags (see Remarks)

## Remarks

See IView::InsertHoleTable2 for more information about hole table templates.

## Availability

SOLIDWORKS 2011 SP02, Revision Number 19.2

## See Also

- `IHoleTable.HoleTag`
