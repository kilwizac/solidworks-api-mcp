---
type: method
interface: ISwOLEObject
member: IGetBuffer
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# ISwOLEObject.IGetBuffer

Gets the data for this OLE object.

## Signature

```csharp
void IGetBuffer(System.Int32 OleBufferSize, out System.Byte BOleData)
```

## Parameters

- `OleBufferSize` (System.Int32): Size of the OLE buffer
- `BOleData` (System.Byte): Byte array for the buffer data

## Remarks

Before calling this method, call ISwOLEObject::BufferSize to get the value for OleBufferSize.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISwOLEObject.Buffer`
