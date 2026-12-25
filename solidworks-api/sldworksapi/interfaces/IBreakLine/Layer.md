---
type: property
interface: IBreakLine
member: Layer
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings]
readonly: false
---

# IBreakLine.Layer

Gets or sets the layer for this break line in the drawing view.

## Signature

```csharp
System.String Layer {get; set;}
```

## Return Value

Name of the layer

## Remarks

An empty string indicates no layer. If you set the layer to a layer name that does not exist, nothing happens.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
