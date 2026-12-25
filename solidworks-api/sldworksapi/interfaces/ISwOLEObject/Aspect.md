---
type: property
interface: ISwOLEObject
member: Aspect
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
readonly: true
---

# ISwOLEObject.Aspect

Gets the viewing aspect for this OLE object.

## Signature

```csharp
System.Int32 Aspect {get;}
```

## Return Value

Viewing aspect as defined in the DVASPECT enumeration (see Remarks)

## Remarks

The ViewingAspect argument uses the DVASPECT enumeration, which has the following values:
- DVASPECT_CONTENT = 1
- DVASPECT_THUMBNAIL = 2
- DVASPECT_ICON = 4
- DVASPECT_DOCPRINT = 8

See the MSDN documentation for additional details about the DVASPECT enumeration.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [ISwOLEObject](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISwOLEObject.html)
