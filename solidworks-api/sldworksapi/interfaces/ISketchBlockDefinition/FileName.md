---
type: property
interface: ISketchBlockDefinition
member: FileName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [file-io, sketches]
readonly: false
---

# ISketchBlockDefinition.FileName

Gets or sets the name of the file to which the block definition is linked.

## Signature

```csharp
System.String FileName {get; set;}
```

## Return Value

Path and filename of the block definition file

## Remarks

The file can be either a native SOLIDWORKS block file (.sldblk) or a non-native SOLIDWORKS file (.dxf or .dwg).

This method gets the name of the file with which this block definition is associated, regardless of whether or not the link is enabled. SOLIDWORKS continues to store the name of the file if the link is disabled. Use ISketchBlockDefintion::LinkToFile to determine if the block definition is linked to a file.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.Save`
