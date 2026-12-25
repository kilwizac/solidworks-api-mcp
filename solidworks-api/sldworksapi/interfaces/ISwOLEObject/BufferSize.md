---
type: property
interface: ISwOLEObject
member: BufferSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
readonly: true
---

# ISwOLEObject.BufferSize

Gets the size of the OLE object data.

## Signature

```csharp
System.Int32 BufferSize {get;}
```

## Return Value

Size of the OLE object data

## Remarks

Call this method before calling ISwOLEObject::IGetBuffer to get the size of the array for that method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

See the ISwOLEObject examples.

## See Also

- `ISwOLEObject.Buffer`
