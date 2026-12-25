---
type: method
interface: ISketchManager
member: MakeSketchBlockFromFile
returns: SketchBlockDefinition
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [file-io, sketches]
---

# ISketchManager.MakeSketchBlockFromFile

Creates a block definition using the specified file.

## Signature

```csharp
SketchBlockDefinition MakeSketchBlockFromFile(MathPoint InsertionPoint, System.String FileName, System.Boolean LinkedToFile, System.Double Scale, System.Double Angle)
```

## Parameters

- `InsertionPoint` (MathPoint): Insertion point, which is a 2D point with z = 0.0, for the block definition
- `FileName` (System.String): Name of the external file to use to create the block definition
- `LinkedToFile` (System.Boolean): True to link the block definition to the file, false to not
- `Scale` (System.Double): Scale for the block definition
- `Angle` (System.Double): Rotation angle for the block definition

## Return Value

Block definition

## Remarks

If the entities of a block are associated with one or more layers and those layers do not already exist in the drawing, then the layers are inserted in the drawing and the associations between the entities of the block and the layers are maintained.

The block instance is inserted on the current drawing layer.

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchManager.MakeSketchBlockFromSelected`
- `ISketchManager.MakeSketchBlockFromSketch`
- `ISketchBlockDefinition.FileName`
- `ISketchBlockDefinition.LinkToFile`
- `ISketchBlockDefinition.Save`
