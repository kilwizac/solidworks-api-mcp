---
type: method
interface: IComponent2
member: IGetTessTriStripSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.IGetTessTriStripSize

Gets the array size of floats required to contain the data returned when calling IComponent2::IGetTessTriStrips.

## Signature

```csharp
System.Int32 IGetTessTriStripSize()
```

## Return Value

Size of the array

## Remarks

Tessellation information is available only when the component is loaded as lightweight.

SOLIDWORKS calculates this number as (3 + FaceCount + StripCount + 3 * VertexCount).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
