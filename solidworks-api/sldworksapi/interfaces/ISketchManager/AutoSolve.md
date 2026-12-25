---
type: property
interface: ISketchManager
member: AutoSolve
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
readonly: false
---

# ISketchManager.AutoSolve

Gets or sets whether SOLIDWORKS automatically solves the sketch geometry of the part while creating it.

## Signature

```csharp
System.Boolean AutoSolve {get; set;}
```

## Return Value

True if automatic solve is on, false if off

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketch.GetAutomaticSolve`
