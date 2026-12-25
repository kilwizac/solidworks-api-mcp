---
type: method
interface: ISketchHatch
member: Select4
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [selections, sketches]
---

# ISketchHatch.Select4

Selects the sketch hatch and marks it.

## Signature

```csharp
System.Boolean Select4(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends the selection to the selection list, false replaces the selection list with this selection
- `Data` (SelectData): ISelectData object

## Return Value

True if the sketch hatch is selected, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISketchHatch.DeSelect`
