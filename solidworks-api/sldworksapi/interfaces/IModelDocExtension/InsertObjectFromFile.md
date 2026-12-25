---
type: method
interface: IModelDocExtension
member: InsertObjectFromFile
returns: SwOLEObject
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, file-io, ui]
---

# IModelDocExtension.InsertObjectFromFile

Inserts an OLE object from a file.

## Signature

```csharp
SwOLEObject InsertObjectFromFile(System.String FilePath, System.Boolean CreateLink, System.Int32 Aspect, System.Double XPos, System.Double YPos, System.Double ZPos)
```

## Parameters

- `FilePath` (System.String): Path and filename for the OLE object file
- `CreateLink` (System.Boolean): True to create an external link to the OLE object file, false to embed the OLE object on the document
- `Aspect` (System.Int32): Viewing aspect of the object as defined in the DVASPECT enumeration (see Remarks)
- `XPos` (System.Double): x coordinate for the OLE object
- `YPos` (System.Double): y coordinate for the OLE object
- `ZPos` (System.Double): z coordinate for the OLE object

## Return Value

Newly inserted object

## Remarks

Currently, only the drawing documents use the x,y,z coordinate position. Part and assembly documents place the inserted object at the upper-right corner of the model view.

The aspect argument uses the DVASPECT enumeration, which has the following values:
- DVASPECT_CONTENT = 1
- DVASPECT_THUMBNAIL = 2
- DVASPECT_ICON = 4
- DVASPECT_DOCPRINT = 8

See the MSDN documentation for additional details about the DVASPECT enumeration.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IModelDocExtension.CreateOLEObject`
- `IModelDocExtension.GetOLEObjects`
- `IModelDocExtension.GetOLEObjectCount`
- `IModelDocExtension.ICreateOLEObject`
- `IModelDocExtension.IGetOLEObjects`
