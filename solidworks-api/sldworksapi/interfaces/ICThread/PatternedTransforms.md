---
type: property
interface: ICThread
member: PatternedTransforms
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
readonly: true
---

# ICThread.PatternedTransforms

Gets the transforms from this cosmetic thread for all of the instances of this cosmetic thread that are patterns of this feature.

## Signature

```csharp
System.Object PatternedTransforms {get;}
```

## Return Value

Array of transforms for the instances of this cosmetic thread

## Remarks

The value returned by this property does not include this cosmetic thread, which is the seed feature and not an pattern instance. Therefore, if this cosmetic thread is not used in a pattern feature, then ICThreadFeatureData::GetTransformsPatternedCount returns 0 and this property returns an empty array.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Patterned Cosmetic Thread Annotations Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_CSharp.htm)
- [Get Patterned Cosmetic Thread Annotations Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_VBNET.htm)
- [Get Patterned Cosmetic Thread Annotations Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_VB.htm)
