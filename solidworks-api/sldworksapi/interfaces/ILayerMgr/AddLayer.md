---
type: method
interface: ILayerMgr
member: AddLayer
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings]
---

# ILayerMgr.AddLayer

Adds a layer to this drawing document.

## Signature

```csharp
System.Int32 AddLayer(System.String NameIn, System.String DescIn, System.Int32 ColorIn, System.Int32 StyleIn, System.Int32 WidthIn)
```

## Parameters

- `NameIn` (System.String): Layer name
- `DescIn` (System.String): Description for the new layer
- `ColorIn` (System.Int32): COLORREF value specifying the desired color of items within this layer
- `StyleIn` (System.Int32): Line style as defined in swLineStyles_e
- `WidthIn` (System.Int32): Line width as defined in swLineWeights_e

## Return Value

1 if the layer was created successfully

## Availability

SOLIDWORKS 99, datecode 1999207
