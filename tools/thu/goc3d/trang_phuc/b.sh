#!/bin/bash
# b.sh <log> <tham số blender...>
L=$1; shift; PYTHONUNBUFFERED=1 PYTHONIOENCODING=utf-8 "/c/Program Files/Blender Foundation/Blender 5.3/blender.exe" -b "$@" > "$L" 2>&1; grep -v "^00:\|^Blender\|^$\|Saved:\|Time:\|Fra:" "$L" | tail -${T:-30}
