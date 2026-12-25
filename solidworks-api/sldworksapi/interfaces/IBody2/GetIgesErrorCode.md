---
type: method
interface: IBody2
member: GetIgesErrorCode
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.GetIgesErrorCode

Gets the current IGES error code.

## Signature

```csharp
System.Int32 GetIgesErrorCode(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Position of the error within the current list of errors

## Return Value

IGES error code

## Remarks

This method is intended for use during IGES processing only.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.GetIgesErrorCount`
