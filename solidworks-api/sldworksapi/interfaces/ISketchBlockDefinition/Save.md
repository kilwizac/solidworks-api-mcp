---
type: method
interface: ISketchBlockDefinition
member: Save
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [file-io, sketches]
---

# ISketchBlockDefinition.Save

Saves the block definition.

## Signature

```csharp
System.Boolean Save(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path, filename, and filename extension of .sldblk to which to save the block definition

## Return Value

True if the block definition is saved, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.FileName`
- `ISketchBlockDefinition.LinkToFile`
- `ISketchManager.MakeSketchBlockFromFile`
- `ISketchManager.MakeSketchBlockFromSelected`
- `ISketchManager.MakeSketchBlockFromSketch`
